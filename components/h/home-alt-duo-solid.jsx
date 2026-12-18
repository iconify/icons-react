import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v8wjctl0l.css';
import '../../css/h/hld_5ccvz.css';
import '../../css/f/f00cqtphf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v8wjctl0l"/><path class="hld_5ccvz"/><path class="f00cqtphf"/>`,
		"fallback": "pikaicons:home-alt-duo-solid",
	});
}

export default Component;
