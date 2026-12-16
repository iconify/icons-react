import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b_wusp8ko {
  cx: 33.713px;
  cy: 18.269px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.204px;
  ry: 2.041px;
}

.swpxg9bys {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.967 32.367c4.242 3.515 1.097 6.795.757 8.26s-2.748 2.016-2.775 0c-.033-2.564-1.491-5.129-3.035-6.307c0 0-.786.027-2.958.429c.111 4.393-2.722 6.193-3.847 7.004s-2.957.419-2.957-.55s.994-.758 1.047-2.145s-1.466-5.889-1.178-6.831s.55-3.272 1.178-4.92c0 0-2.094.602-3.664 3.952c-.288-2.12-.864-2.88-.864-2.88c-1.152 2.304-1.858 2.88-1.858 2.88c-1.335-3.822 2.565-7.802 7.066-8.377");
}

.tabs7bcpz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.323 22.583c3.024.014 6.241 2.185 5.744 5.509c-1.44-1.309-2.173-.995-2.173-.995c.576 1.073.34 2.8.34 2.8c-1.884-2.486-3.76-4.416-6.778-1.203c-.81.863-.366 2.879-2.224 4.475");
}

.y1ie-xsie {
  cx: 24.361px;
  cy: 18.13px;
  r: 1.902px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.y48p7mplc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.22 23.189c-2.723-2.303-2.984-5.81-2.984-5.81c-7.485-1.1-10.155-5.862-9.684-11.097c9.003-.837 11.83 3.612 11.83 3.612c4.292-4.92 10.887-5.653 16.906-.785c5.915-3.769 8.114-2.617 8.114-2.617c.942 5.443-5.183 8.427-5.183 8.427c1.675 8.532-6.542 10.311-6.542 10.311c-2.251 7.171-13.923 4.868-13.923 4.868");
}

.zuh7_fl9b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.454 35.19c-.102 1.844-2.457 1.582-3.295-.965s.274-3.6.274-3.6M28.112 19.28c1.815-.226 3.978.611 3.978.611c-1.605.559-2.984 1.623-2.984 1.623");
}
</style><path class="y48p7mplc"/><path class="tabs7bcpz"/><path class="swpxg9bys"/><path class="zuh7_fl9b"/><circle class="y1ie-xsie"/><ellipse class="b_wusp8ko"/>`,
		"fallback": "arcticons:peglin",
	});
}

export default Component;
