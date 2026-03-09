import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { fullName, gender, schoolName } = body;

        if (!fullName || !gender || !schoolName) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (gender !== 'Laki - Laki' && gender !== 'Perempuan') {
            return NextResponse.json({ error: 'Invalid gender value' }, { status: 400 });
        }

        // Get the current user count for this gender to determine the next ID
        const countResult = await sql`
      SELECT COUNT(*) as count FROM registrations WHERE gender = ${gender}
    `;
        const count = parseInt(countResult.rows[0].count, 10);
        const nextNumber = count + 1;

        const prefix = gender === 'Laki - Laki' ? 'PA' : 'PI';
        const suffix = String(nextNumber).padStart(3, '0');
        const generatedId = `${prefix}${suffix}`;

        // Insert the new record
        await sql`
      INSERT INTO registrations (generated_id, full_name, gender, school_name)
      VALUES (${generatedId}, ${fullName}, ${gender}, ${schoolName})
    `;

        return NextResponse.json({
            success: true,
            id: generatedId,
            fullName: fullName,
            schoolName: schoolName
        }, { status: 200 });

    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
