import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v7cgb6bbp.css';
import '../../css/s/s3uyqvb6m.css';
import '../../css/y/y15mhcd6g.css';
import '../../css/p/p64einmak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v7cgb6bbp"/><path class="s3uyqvb6m"/><path class="y15mhcd6g"/><line x1="12" x2="12" y1="7" y2="8.5"/><path class="p64einmak"/></g>`,
		"fallback": "nodo:subscription-pause",
	});
}

export default Component;
