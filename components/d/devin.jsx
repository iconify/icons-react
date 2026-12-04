import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uz_weo_mi.css';
import '../../css/g/g77kxxbbp.css';
import '../../css/x/xwe2ldb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uz_weo_mi"/><path class="g77kxxbbp"/><path class="xwe2ldb4p"/>`,
		"fallback": "thesvg-color:devin",
	});
}

export default Component;
