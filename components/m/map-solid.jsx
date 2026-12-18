import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qw6giccfp.css';
import '../../css/r/rql58zb7o.css';
import '../../css/j/ja-10tt8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qw6giccfp"/><path class="rql58zb7o"/><path class="ja-10tt8j"/>`,
		"fallback": "pikaicons:map-solid",
	});
}

export default Component;
