import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo2efjnbt.css';
import '../../css/x/xesq0wd5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lo2efjnbt"/><path class="xesq0wd5f"/>`,
		"fallback": "pikaicons:figma-duo-stroke",
	});
}

export default Component;
