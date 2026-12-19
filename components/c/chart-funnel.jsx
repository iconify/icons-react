import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e77uc_5el.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e77uc_5el"/>`,
		"fallback": "qingicon:chart-funnel",
	});
}

export default Component;
