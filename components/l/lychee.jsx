import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o5g3h5tmx.css';
import '../../css/h/h0t-8ab3d.css';
import '../../css/v/v2syttbea.css';
import '../../css/z/zs0v8d5vm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o5g3h5tmx"/><path class="h0t-8ab3d"/><path class="v2syttbea"/><path class="zs0v8d5vm"/>`,
		"fallback": "selfhst:lychee",
	});
}

export default Component;
