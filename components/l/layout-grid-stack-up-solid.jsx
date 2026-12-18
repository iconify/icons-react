import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yp4v-9bzk.css';
import '../../css/c/cwkpmsbqw.css';
import '../../css/l/l1g6kdbxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yp4v-9bzk"/><path class="cwkpmsbqw"/><path class="l1g6kdbxc"/>`,
		"fallback": "pikaicons:layout-grid-stack-up-solid",
	});
}

export default Component;
