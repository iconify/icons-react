import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/upegn3n4t.css';
import '../../css/i/i2i2fbbcx.css';
import '../../css/w/wrck1ebui.css';
import '../../css/l/ljh3yv6yj.css';
import '../../css/u/ud5dqibpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="upegn3n4t"/><circle class="i2i2fbbcx"/><circle class="wrck1ebui"/><circle class="ljh3yv6yj"/><circle class="ud5dqibpp"/></g>`,
		"fallback": "nodo:allergy",
	});
}

export default Component;
