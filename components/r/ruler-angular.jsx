import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d415467ub.css';
import '../../css/y/ykeqsrf6t.css';
import '../../css/w/wsxfrub5c.css';
import '../../css/l/lv3vcl-mb.css';
import '../../css/c/cpb7cibdz.css';
import '../../css/v/vem6z1bre.css';
import '../../css/n/n1az3kgte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d415467ub"/><path class="ykeqsrf6t"/><path class="wsxfrub5c"/><path class="lv3vcl-mb"/><path class="cpb7cibdz"/><path class="vem6z1bre"/><path class="n1az3kgte"/></g>`,
		"fallback": "biskit:ruler-angular",
	});
}

export default Component;
