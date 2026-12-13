import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v7s5g7jpp.css';
import '../../css/d/drjoy9w4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary v7s5g7jpp"/><path class="drjoy9w4o primary"/>`,
		"fallback": "iconaut:supabase-duo",
	});
}

export default Component;
