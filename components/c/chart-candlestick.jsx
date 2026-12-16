import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/jjhnk_bby.css';
import '../../css/a/a5ndrz6as.css';
import '../../css/f/fv9n6sbnj.css';
import '../../css/t/tkn4bdbpb.css';
import '../../css/e/e5b83tbyp.css';
import '../../css/a/a0nplq5fe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="jjhnk_bby wm-shadow"/><path class="a5ndrz6as wm-shadow"/><path class="fv9n6sbnj"/><path class="tkn4bdbpb"/><path class="e5b83tbyp"/><path class="a0nplq5fe"/></g>`,
		"fallback": "withicons-brutal:chart-candlestick",
	});
}

export default Component;
