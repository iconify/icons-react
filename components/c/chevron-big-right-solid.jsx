import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zdwfls80n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zdwfls80n"/>`,
		"fallback": "pikaicons:chevron-big-right-solid",
	});
}

export default Component;
