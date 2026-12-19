import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lauh11bsv.css';
import '../../css/z/z9foj0s3t.css';
import '../../css/e/e9e0o-9st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lauh11bsv"/><path class="z9foj0s3t"/><path class="e9e0o-9st"/></g>`,
		"fallback": "fmicon:leaf-outline",
	});
}

export default Component;
