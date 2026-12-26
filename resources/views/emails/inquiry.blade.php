New inquiry from the Hasnain Lift website

Reference: {{ $inquiry->reference }}
Name: {{ $inquiry->name }}
Phone: {{ $inquiry->phone }}
Email: {{ $inquiry->email }}
Company: {{ $inquiry->company ?: '-' }}
Inquiry type: {{ $inquiry->inquiry_type ?: '-' }}
Building type: {{ $inquiry->building_type ?: '-' }}
Location: {{ $inquiry->location ?: '-' }}
Floors / Lifts: {{ $inquiry->floors ?: '-' }} / {{ $inquiry->lifts ?: '-' }}

Message:
{{ $inquiry->message ?: '-' }}
