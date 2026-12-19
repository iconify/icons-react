import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x9g9yp5pd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x9g9yp5pd"/>`,
		"fallback": "qingicon:timeslot",
	});
}

export default Component;
