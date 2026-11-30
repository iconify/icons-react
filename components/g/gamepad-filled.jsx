import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x99y_ubyb.css';
import '../../css/y/yu0zl7giu.css';
import '../../css/p/p-5xo72tj.css';
import '../../css/z/zu3g2eb-r.css';
import '../../css/y/y9ah7xbmj.css';
import '../../css/k/kcujq9bdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGx1CLzdUg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x99y_ubyb"/><path class="yu0zl7giu"/><path class="p-5xo72tj"/><path class="zu3g2eb-r"/></mask><g mask="url(#SVGx1CLzdUg)"><path class="y9ah7xbmj"/><path class="kcujq9bdj"/></g></g>`,
		"fallback": "kineticons:gamepad-filled",
	});
}

export default Component;
