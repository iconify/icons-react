import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yq_vi0b5a.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yq_vi0b5a"/>`,
		"fallback": "pinhead:briefcase-with-palette",
	});
}

export default Component;
