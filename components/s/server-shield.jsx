import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/a/aee-oz2at.css';
import '../../css/j/j9dbowghp.css';
import '../../css/u/uk7hr0bhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="al8mucqsy"/><path class="aee-oz2at"/><line x1="6.5" x2="10" y1="6.5" y2="6.5"/><circle class="j9dbowghp"/><line x1="6.5" x2="10" y1="17.5" y2="17.5"/><path class="uk7hr0bhv"/></g>`,
		"fallback": "nodo:server-shield",
	});
}

export default Component;
