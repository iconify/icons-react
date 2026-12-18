import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p6-6dbj6l.css';
import '../../css/i/ieryh439x.css';
import '../../css/k/kmo4hkd3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p6-6dbj6l"/><path class="p6-6dbj6l"/><path class="ieryh439x"/><path class="kmo4hkd3n"/></g>`,
		"fallback": "biskit:wave",
	});
}

export default Component;
