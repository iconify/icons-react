import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jmbk0sygw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jmbk0sygw"/>`,
		"fallback": "kineticons:typo3-logo-filled",
	});
}

export default Component;
