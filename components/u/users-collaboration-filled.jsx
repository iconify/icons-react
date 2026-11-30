import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g90szcbwu.css';
import '../../css/r/r7z88kbyq.css';
import '../../css/j/jizzvhbxt.css';
import '../../css/h/hmrl3ikzu.css';
import '../../css/w/ww544bb2j.css';
import '../../css/i/i1uew6b0p.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4RLDbbMq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g90szcbwu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r7z88kbyq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jizzvhbxt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hmrl3ikzu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ww544bb2j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i1uew6b0p"/></g></mask><rect mask="url(#SVG4RLDbbMq)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:users-collaboration-filled",
	});
}

export default Component;
