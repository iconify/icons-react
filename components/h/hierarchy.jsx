import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/du7dq6bsu.css';
import '../../css/o/obtqoibts.css';
import '../../css/w/wrl_n_bew.css';
import '../../css/e/e0u3qtbzv.css';
import '../../css/n/nrqtibcbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="du7dq6bsu"/><path class="obtqoibts"/><path class="wrl_n_bew"/><path class="e0u3qtbzv"/><path class="nrqtibcbo"/></g>`,
		"fallback": "biskit:hierarchy",
	});
}

export default Component;
