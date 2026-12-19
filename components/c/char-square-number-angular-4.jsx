import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jxqcbd9vo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jxqcbd9vo"/>`,
		"fallback": "qingicon:char-square-number-angular-4",
	});
}

export default Component;
