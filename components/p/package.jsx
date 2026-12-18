import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qswgoe75v.css';
import '../../css/s/sva1m0jvc.css';
import '../../css/o/okgffu_re.css';
import '../../css/t/ts888hz1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qswgoe75v"/><path class="sva1m0jvc"/><path class="okgffu_re"/><path class="ts888hz1i"/></g>`,
		"fallback": "biskit:package",
	});
}

export default Component;
