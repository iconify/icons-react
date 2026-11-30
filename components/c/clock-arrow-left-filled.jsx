import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/kluqwjbel.css';
import '../../css/w/ww21lfsnw.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/k/kt9pv4gud.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGCu6FzbCh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kluqwjbel"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ww21lfsnw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g5fcbqbnu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kt9pv4gud"/></g></mask><rect mask="url(#SVGCu6FzbCh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:clock-arrow-left-filled",
	});
}

export default Component;
