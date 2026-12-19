import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s9nwxrb3i.css';
import '../../css/n/n_mdeccwu.css';
import '../../css/e/ea6qdgbrb.css';
import '../../css/q/qkrtrqibz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s9nwxrb3i"/><path class="n_mdeccwu"/><path class="ea6qdgbrb"/><path class="qkrtrqibz"/></g>`,
		"fallback": "fmicon:lamp-slash",
	});
}

export default Component;
