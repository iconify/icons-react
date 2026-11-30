import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cjso7vdbv {
  d: path("M6.2857 18C3.9188 18 2 16.1038 2 13.7647C2 11.4256 3.9188 9.52942 6.2857 9.52942C6.5698 9.52942 6.8475 9.55672 7.1162 9.60892");
}

.em3it6bqg {
  d: path("M14.9976 17.852V18.4527C14.9976 20.1115 13.6371 21.4562 11.9588 21.4562C11.0784 21.4562 10.2855 21.0861 9.73047 20.4948");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.l1klfeqmn {
  d: path("M9.00195 18.5727V17.972C9.00195 16.3133 10.3573 14.9686 12.0292 14.9686C12.912 14.9686 13.7066 15.3435 14.26 15.9417");
}

.mfrdun1mq {
  d: path("M15.8936 18.8606L14.9975 17.852L13.9473 18.8606");
}

.ncqux8n4w {
  d: path("M8.10742 17.5636L9.00112 18.5727L10.0537 17.5636");
}

.qh8l5xm5a {
  d: path("M7.11523 9.60889C7.67963 9.71839 8.20433 9.93739 8.66573 10.2426");
}

.rbjndl2la {
  d: path("M19.9999 8.06137C19.4622 7.60647 18.838 7.24847 18.155 7.01497C17.5692 6.81467 16.9403 6.70587 16.2856 6.70587C15.6177 6.70587 14.9766 6.81907 14.3809 7.02717");
}

.w02rgxbuu {
  d: path("M22 12.3529C22 15.0599 20.0726 17.3221 17.5 17.8722");
}

.z7kmchy6r {
  d: path("M7.11602 9.6089C6.88692 8.9978 6.76172 8.3369 6.76172 7.6471C6.76172 4.5283 9.32012 2 12.476 2C15.4157 2 17.8369 4.1937 18.1549 7.015");
}
</style><g class="hntgybcog"><path class="cjso7vdbv"/><path class="rbjndl2la"/><path class="z7kmchy6r"/><path class="qh8l5xm5a"/><path class="w02rgxbuu"/><path class="l1klfeqmn"/><path class="ncqux8n4w"/><path class="em3it6bqg"/><path class="mfrdun1mq"/></g>`,
		"fallback": "solar:cloud-sync-broken",
	});
}

export default Component;
