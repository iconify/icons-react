import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y4m_2rb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y4m_2rb6w"/>`,
		"fallback": "withicons:chart-histogram-solid",
	});
}

export default Component;
