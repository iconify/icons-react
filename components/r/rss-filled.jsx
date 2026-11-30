import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/m248l5bnw.css';
import '../../css/y/yqbmw5gyy.css';
import '../../css/z/z-fqwdbvr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVxRLzcPF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m248l5bnw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yqbmw5gyy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z-fqwdbvr"/></g></mask><rect mask="url(#SVGVxRLzcPF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rss-filled",
	});
}

export default Component;
