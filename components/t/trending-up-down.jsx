import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yfblx6axs.css';
import '../../css/t/twptqp47y.css';
import '../../css/w/w06qnlbjs.css';
import '../../css/j/jzk3ex2hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yfblx6axs"/><path class="twptqp47y"/><path class="w06qnlbjs"/><path class="jzk3ex2hz"/></g>`,
		"fallback": "kubai-line:trending-up-down",
	});
}

export default Component;
