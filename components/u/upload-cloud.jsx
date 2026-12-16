import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcbnmlbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcbnmlbum"/>`,
		"fallback": "meteor-icons:upload-cloud",
	});
}

export default Component;
