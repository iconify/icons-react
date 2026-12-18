import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wwa3ysbke.css';
import '../../css/r/rijno-51k.css';
import '../../css/f/flqp75kor.css';
import '../../css/u/u6su0_dee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wwa3ysbke"/><path class="rijno-51k"/><path class="flqp75kor"/><path class="u6su0_dee"/></g>`,
		"fallback": "biskit:card-remove",
	});
}

export default Component;
