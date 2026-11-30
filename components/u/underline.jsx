import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/me3s3fbuc.css';
import '../../css/a/apw_wedhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="me3s3fbuc"/><path class="apw_wedhf"/></g>`,
		"fallback": "kineticons:underline",
	});
}

export default Component;
