import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/z2tlg316u.css';
import '../../css/d/dh6qfquhw.css';
import '../../css/d/di2gobcxa.css';
import '../../css/w/whainbbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="z2tlg316u"/><path class="dh6qfquhw"/></g><path class="di2gobcxa"/><path class="whainbbuj"/></g>`,
		"fallback": "fmicon:profile-delete-twotone",
	});
}

export default Component;
