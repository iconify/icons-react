import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2c8sbc5t.css';
import '../../css/a/a523h9bda.css';
import '../../css/a/axyqg5uel.css';
import '../../css/v/vux4gkbhn.css';
import '../../css/z/z475fobui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2c8sbc5t"/><path class="a523h9bda"/><path class="axyqg5uel"/><path class="vux4gkbhn"/><path class="z475fobui"/></g>`,
		"fallback": "kineticons:rain-duotone",
	});
}

export default Component;
