import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/is42sibxz.css';
import '../../css/x/xxv79d17d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="is42sibxz"/><path class="xxv79d17d"/><line x1="7" x2="17" y1="14" y2="14"/><line x1="7" x2="17" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:warehouse",
	});
}

export default Component;
