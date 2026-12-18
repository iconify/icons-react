import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hhua-gz3s.css';
import '../../css/z/zrfaydb3z.css';
import '../../css/g/gs4yt5b2c.css';
import '../../css/o/oxhs_p4zw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hhua-gz3s"/><path class="zrfaydb3z"/><path class="gs4yt5b2c"/><path class="oxhs_p4zw"/></g>`,
		"fallback": "biskit:documents",
	});
}

export default Component;
