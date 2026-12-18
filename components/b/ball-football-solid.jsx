import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddv9cx5id.css';
import '../../css/l/lkhe0zbla.css';
import '../../css/v/v5yh7zb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ddv9cx5id"/><path clip-rule="evenodd" class="lkhe0zbla"/><path class="v5yh7zb2h"/>`,
		"fallback": "pikaicons:ball-football-solid",
	});
}

export default Component;
