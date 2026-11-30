import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jrs_3pk7v.css';
import '../../css/z/zidltjbli.css';
import '../../css/c/ca28ydbcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jrs_3pk7v"/><path class="zidltjbli"/><path class="ca28ydbcw"/></g>`,
		"fallback": "kubai-line:timer",
	});
}

export default Component;
