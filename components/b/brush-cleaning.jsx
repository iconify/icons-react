import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/y9o71ub4k.css';
import '../../css/b/b2166bz8r.css';
import '../../css/s/se3c13bin.css';
import '../../css/u/uubkzxirn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="y9o71ub4k"/><path class="b2166bz8r"/><path class="se3c13bin"/><path class="uubkzxirn"/></g>`,
		"fallback": "matita:brush-cleaning",
	});
}

export default Component;
