import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/emrr_8bmj.css';
import '../../css/q/q1cx0fbip.css';
import '../../css/t/thma_tblk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="emrr_8bmj"/><path class="q1cx0fbip"/><path class="thma_tblk"/>`,
		"fallback": "pikaicons:ai-01",
	});
}

export default Component;
