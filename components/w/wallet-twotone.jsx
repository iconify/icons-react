import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g56tfebny.css';
import '../../css/z/zbymkccfs.css';
import '../../css/r/r-7vfe2by.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g56tfebny"/><path class="zbymkccfs"/><path class="r-7vfe2by"/></g>`,
		"fallback": "fmicon:wallet-twotone",
	});
}

export default Component;
