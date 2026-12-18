import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/j/jj6y_qbce.css';
import '../../css/z/zv8alsb7h.css';
import '../../css/i/i2klg4bgj.css';
import '../../css/r/re7oe9bft.css';
import '../../css/z/zgg3h5dsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="jj6y_qbce"/><path class="zv8alsb7h"/><path class="i2klg4bgj"/><path class="re7oe9bft"/><path class="zgg3h5dsz"/></g>`,
		"fallback": "biskit:cloud-add",
	});
}

export default Component;
