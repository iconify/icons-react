import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xgr40k-0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xgr40k-0q"/>`,
		"fallback": "kineticons:nextflow-logo",
	});
}

export default Component;
