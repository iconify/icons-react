import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gx59jim7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gx59jim7v"/>`,
		"fallback": "qingicon:table-freeze-panes",
	});
}

export default Component;
