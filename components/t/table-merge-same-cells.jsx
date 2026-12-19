import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/skyjvqbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="skyjvqbby"/>`,
		"fallback": "qingicon:table-merge-same-cells",
	});
}

export default Component;
