import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/ij974h4mh.css';
import '../../css/z/zd54zvfjj.css';
import '../../css/v/vzkgfsbhf.css';
import '../../css/t/tj-gxvbnz.css';
import '../../css/k/kmu3imdzh.css';
import '../../css/v/v-yh1jesg.css';
import '../../css/w/wthp1nbxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGa8V9ty3m" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ij974h4mh"/></mask><mask id="SVGiBS8KcHz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zd54zvfjj"/></mask><g mask="url(#SVGa8V9ty3m)"><path class="vzkgfsbhf"/><path class="tj-gxvbnz"/></g><path class="kmu3imdzh"/><g mask="url(#SVGiBS8KcHz)"><path class="v-yh1jesg"/></g><path class="wthp1nbxj"/></g>`,
		"fallback": "kineticons:kayak-filled",
	});
}

export default Component;
