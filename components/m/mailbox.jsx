import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/ruxurvgqj.css';
import '../../css/m/myz4llnzx.css';
import '../../css/l/l-cq5q3lh.css';
import '../../css/u/uzkoaipat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ruxurvgqj"/><path class="myz4llnzx"/><path class="l-cq5q3lh"/><path class="uzkoaipat"/></g>`,
		"fallback": "kubai-line:mailbox",
	});
}

export default Component;
