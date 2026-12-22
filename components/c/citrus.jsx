import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sytsu8bfd.css';
import '../../css/w/wyl34ccpt.css';
import '../../css/j/jnfxlybzv.css';
import '../../css/g/g89ukipti.css';
import '../../css/z/zhdunf4ma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="sytsu8bfd"/><path class="wyl34ccpt"/><path class="jnfxlybzv"/><path class="g89ukipti"/><path class="zhdunf4ma"/></g>`,
		"fallback": "matita:citrus",
	});
}

export default Component;
