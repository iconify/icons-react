import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/grbhczgrv.css';
import '../../css/b/bv-oseb1f.css';
import '../../css/i/ijijy6s-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path transform="rotate(45 9.78 11.08)" class="grbhczgrv"/><path transform="rotate(45 9.78 11.08)" class="bv-oseb1f"/><path transform="rotate(45 9.78 11.08)" class="ijijy6s-t"/></g>`,
		"fallback": "kubai-line:test-tube-diagonal",
	});
}

export default Component;
