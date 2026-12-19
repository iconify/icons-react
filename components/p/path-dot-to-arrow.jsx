import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dbt1-vb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dbt1-vb8h"/>`,
		"fallback": "qingicon:path-dot-to-arrow",
	});
}

export default Component;
