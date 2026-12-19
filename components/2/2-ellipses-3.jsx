import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tdadc_p3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tdadc_p3m"/>`,
		"fallback": "qingicon:2-ellipses-3",
	});
}

export default Component;
