import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sd7n44oyp.css';
import '../../css/c/ckmyi-b5d.css';
import '../../css/c/c95aaob4f.css';
import '../../css/o/o412koblf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sd7n44oyp"/><path class="ckmyi-b5d"/><path class="c95aaob4f"/><path class="o412koblf"/></g>`,
		"fallback": "biskit:document-lock",
	});
}

export default Component;
