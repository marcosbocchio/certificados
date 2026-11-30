@if($dias < 0)
<span style="background-color:#FDECEA; color:#B42318; font-size:12px; font-weight:bold; padding:3px 8px; white-space:nowrap;">Vencido</span>
@elseif($dias == 0)
<span style="background-color:#FFF6E0; color:#7A4B00; font-size:12px; font-weight:bold; padding:3px 8px; white-space:nowrap;">Vence hoy</span>
@else
<span style="background-color:#FFF6E0; color:#7A4B00; font-size:12px; font-weight:bold; padding:3px 8px; white-space:nowrap;">En {{ $dias }} {{ $dias == 1 ? 'día' : 'días' }}</span>
@endif
