import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzu5zh6_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzu5zh6_l"/>`,
		"fallback": "qingicon:rectangle-image-pencil-simple",
	});
}

export default Component;
