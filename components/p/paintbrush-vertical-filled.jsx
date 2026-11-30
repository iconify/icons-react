import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/sm0h_acle.css';
import '../../css/f/fda70rbuo.css';
import '../../css/u/uct5en6cj.css';
import '../../css/c/csu9uge5s.css';
import '../../css/a/avvilnbqt.css';
import '../../css/d/du3lp9jdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGk2npZdpj" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="sm0h_acle"/><path class="fda70rbuo"/></mask><g mask="url(#SVGk2npZdpj)"><path class="uct5en6cj"/><path class="csu9uge5s"/><path class="avvilnbqt"/></g><path class="du3lp9jdq"/></g>`,
		"fallback": "kineticons:paintbrush-vertical-filled",
	});
}

export default Component;
