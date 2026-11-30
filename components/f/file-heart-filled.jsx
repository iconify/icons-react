import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/n/nefqarbjs.css';
import '../../css/v/vq_r3xbfi.css';
import '../../css/g/gdiuabcdn.css';
import '../../css/j/jq4w3cc3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="nefqarbjs"/><path class="vq_r3xbfi"/><path class="gdiuabcdn"/></g><path class="jq4w3cc3j"/></g>`,
		"fallback": "kineticons:file-heart-filled",
	});
}

export default Component;
