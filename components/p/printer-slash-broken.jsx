import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fem6f6jsw.css';
import '../../css/a/a9270yd7c.css';
import '../../css/o/otevhbj2c.css';
import '../../css/b/b99fh_bzg.css';
import '../../css/l/l9xe1loys.css';
import '../../css/p/p7fdmab5m.css';
import '../../css/z/z5gidhjii.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fem6f6jsw"/><path class="a9270yd7c"/><path class="otevhbj2c"/><path class="b99fh_bzg"/><path class="l9xe1loys"/><path class="p7fdmab5m"/><path class="z5gidhjii"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:printer-slash-broken",
	});
}

export default Component;
